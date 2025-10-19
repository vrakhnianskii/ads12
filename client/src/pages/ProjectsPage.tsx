import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, FolderOpen, Search, Pin, MoreVertical, X, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  addProject,
  setCurrentProject,
  toggleProjectPin,
  deleteProject as deleteProjectAction,
  cloneProject as cloneProjectAction,
  updateProject,
  updateProjectTags as updateProjectTagsAction,
  updateProjectStatus,
  type ProjectStatus,
} from "@/store/slices/projectsSlice";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ProjectsPage() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const dispatch = useAppDispatch();
  const projects = useAppSelector(state => state.projects.projects);
  const currentProjectId = useAppSelector(state => state.projects.currentProjectId);

  const [searchQuery, setSearchQuery] = useState("");
  const [tagsDialogOpen, setTagsDialogOpen] = useState(false);
  const [tagsProjectId, setTagsProjectId] = useState<string>("");
  const [editingTags, setEditingTags] = useState<string[]>([]);
  const [editTagInput, setEditTagInput] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const [editingCardProjectId, setEditingCardProjectId] = useState<string>("");
  const [editedCardProjectName, setEditedCardProjectName] = useState("");

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isSearchOpen && searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSearchOpen]);

  const generateUniqueProjectName = () => {
    const baseName = "New Project";
    const existingNames = projects.map(p => p.name);
    
    if (!existingNames.includes(baseName)) {
      return baseName;
    }
    
    let counter = 1;
    while (existingNames.includes(`${baseName} ${counter}`)) {
      counter++;
    }
    
    return `${baseName} ${counter}`;
  };

  const handleStartCreateProject = () => {
    const generatedName = generateUniqueProjectName();
    const newProject = {
      id: `proj-${Date.now()}`,
      name: generatedName,
      description: "",
      createdAt: new Date().toISOString(),
      tags: [],
      pinned: false,
      status: 'not_started' as ProjectStatus,
    };

    dispatch(addProject(newProject));
    dispatch(setCurrentProject(newProject.id));
    
    toast({
      title: "Success",
      description: "Project created",
    });
    
    setLocation('/selection');
  };

  const handleOpenProject = (id: string) => {
    dispatch(setCurrentProject(id));
    setLocation('/selection');
  };

  const handleEditTagsClick = (projectId: string, currentTags: string[]) => {
    setTagsProjectId(projectId);
    setEditingTags(currentTags || []);
    setEditTagInput("");
    setTagsDialogOpen(true);
  };

  const handleAddEditTag = () => {
    const tag = editTagInput.trim();
    if (tag && !editingTags.includes(tag)) {
      setEditingTags([...editingTags, tag]);
      setEditTagInput("");
    }
  };

  const handleRemoveEditTag = (tagToRemove: string) => {
    setEditingTags(editingTags.filter(tag => tag !== tagToRemove));
  };

  const handleEditTagsSubmit = () => {
    if (tagsProjectId) {
      dispatch(updateProjectTagsAction({ id: tagsProjectId, tags: editingTags }));
      toast({
        title: "Success",
        description: "Tags updated",
      });
      setTagsDialogOpen(false);
      setTagsProjectId("");
      setEditingTags([]);
      setEditTagInput("");
    }
  };

  const handleEditTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddEditTag();
    }
  };

  const handleStartEditingCardProjectName = (projectId: string, projectName: string) => {
    setEditingCardProjectId(projectId);
    setEditedCardProjectName(projectName);
  };

  const handleSaveCardProjectName = () => {
    if (!editingCardProjectId || !editedCardProjectName.trim()) {
      setEditingCardProjectId("");
      return;
    }

    const trimmedName = editedCardProjectName.trim();
    dispatch(updateProject({ id: editingCardProjectId, updates: { name: trimmedName } }));
    
    toast({
      title: "Success",
      description: "Project name updated",
    });
    
    setEditingCardProjectId("");
  };

  const handleCardProjectNameKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSaveCardProjectName();
    } else if (e.key === 'Escape') {
      setEditingCardProjectId("");
    }
  };


  const filteredProjects = projects.filter(project => 
    project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <>
    <div className="flex flex-col h-full bg-background">
        <div className="border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-display-lg text-foreground">Projects</h1>
              <p className="text-body-sm text-muted-foreground mt-1" data-testid="text-projects-page-subtitle">Select or create</p>
            </div>
            <div className="flex items-center gap-2" ref={searchContainerRef}>
              {!isSearchOpen && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSearchOpen(true)}
                  data-testid="button-toggle-search"
                >
                  <Search className="w-4 h-4" />
                </Button>
              )}
              <div className="flex items-center justify-end overflow-hidden transition-all duration-300" style={{ width: isSearchOpen ? '320px' : '0px' }}>
                <Input
                  type="search"
                  placeholder="Search projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full"
                  data-testid="input-search-projects"
                />
              </div>
              <Button
                onClick={handleStartCreateProject}
                size="default"
                data-testid="button-create-project"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Project
              </Button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid gap-4">
            {filteredProjects.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-body">
                  {searchQuery ? 'No projects found matching your search.' : 'No projects yet. Create your first project to get started.'}
                </p>
              </div>
            ) : (
              filteredProjects.map((project) => (
                <Card key={project.id} data-testid={`project-card-${project.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        {editingCardProjectId === project.id ? (
                          <Input
                            type="text"
                            value={editedCardProjectName}
                            onChange={(e) => setEditedCardProjectName(e.target.value)}
                            onBlur={handleSaveCardProjectName}
                            onKeyDown={handleCardProjectNameKeyDown}
                            autoFocus
                            className="text-h3 font-semibold border-0 p-0 h-auto focus-visible:ring-0 bg-transparent mb-2"
                            data-testid={`input-project-name-${project.id}`}
                          />
                        ) : (
                          <h3 
                            className="text-h3 text-foreground cursor-pointer hover:text-foreground/80 mb-2" 
                            onClick={() => handleStartEditingCardProjectName(project.id, project.name)}
                            data-testid={`text-project-name-${project.id}`}
                          >
                            {project.name}
                          </h3>
                        )}
                        {project.description && (
                          <p className="text-body text-muted-foreground mb-2">
                            {project.description}
                          </p>
                        )}
                        <p className="text-body-sm text-muted-foreground mb-2">
                          Created: {new Date(project.createdAt).toLocaleString('ru-RU', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                            second: '2-digit'
                          })}
                        </p>
                        {project.tags && project.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {project.tags.map((tag, index) => (
                              <Badge key={index} variant="secondary" className="gap-1" data-testid={`project-tag-${index}`}>
                                {tag}
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const newTags = project.tags?.filter(t => t !== tag) || [];
                                    dispatch(updateProjectTagsAction({ id: project.id, tags: newTags }));
                                    toast({
                                      title: "Success",
                                      description: "Tag removed",
                                    });
                                  }}
                                  className="ml-1 hover:text-destructive"
                                  data-testid={`button-remove-tag-${index}`}
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="flex gap-2 items-center">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            dispatch(toggleProjectPin(project.id));
                          }}
                          className="p-2 rounded hover-elevate active-elevate-2"
                          data-testid={`button-pin-${project.id}`}
                        >
                          <Pin className={`w-4 h-4 flex-shrink-0 ${project.pinned ? 'text-primary' : 'text-muted-foreground'}`} />
                        </button>
                        <Popover>
                          <PopoverTrigger asChild>
                            <button
                              className="p-2 rounded hover-elevate active-elevate-2"
                              data-testid={`button-more-${project.id}`}
                            >
                              <MoreVertical className="w-4 h-4 text-foreground flex-shrink-0" />
                            </button>
                          </PopoverTrigger>
                          <PopoverContent className="w-48 p-2" align="end">
                            <div className="space-y-1">
                              <button
                                onClick={() => handleOpenProject(project.id)}
                                className="w-full flex items-center px-3 py-2 text-body rounded-md hover-elevate active-elevate-2 text-left"
                                data-testid={`button-open-${project.id}`}
                              >
                                <span className="text-foreground">Open</span>
                              </button>
                              <button
                                onClick={() => {
                                  dispatch(cloneProjectAction(project.id));
                                  toast({
                                    title: "Success",
                                    description: "Project copied",
                                  });
                                }}
                                className="w-full flex items-center px-3 py-2 text-body rounded-md hover-elevate active-elevate-2 text-left"
                                data-testid={`button-clone-${project.id}`}
                              >
                                <span className="text-foreground">Clone</span>
                              </button>
                              <button
                                onClick={() => {
                                  const newName = prompt('Enter new name:', project.name);
                                  if (newName && newName.trim()) {
                                    dispatch(updateProject({ id: project.id, updates: { name: newName.trim() } }));
                                    toast({
                                      title: "Success",
                                      description: "Project renamed",
                                    });
                                  }
                                }}
                                className="w-full flex items-center px-3 py-2 text-body rounded-md hover-elevate active-elevate-2 text-left"
                                data-testid={`button-rename-${project.id}`}
                              >
                                <span className="text-foreground">Rename</span>
                              </button>
                              <button
                                onClick={() => handleEditTagsClick(project.id, project.tags || [])}
                                className="w-full flex items-center px-3 py-2 text-body rounded-md hover-elevate active-elevate-2 text-left"
                                data-testid={`button-edit-tags-${project.id}`}
                              >
                                <span className="text-foreground">Edit Tags</span>
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm(`Are you sure you want to delete "${project.name}"?`)) {
                                    dispatch(deleteProjectAction(project.id));
                                    toast({
                                      title: "Success",
                                      description: "Project deleted",
                                    });
                                  }
                                }}
                                className="w-full flex items-center px-3 py-2 text-body rounded-md hover-elevate active-elevate-2 text-left"
                                data-testid={`button-delete-${project.id}`}
                              >
                                <span className="text-destructive">Delete</span>
                              </button>
                            </div>
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>

      <Dialog open={tagsDialogOpen} onOpenChange={setTagsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Tags</DialogTitle>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <Input
              value={editTagInput}
              onChange={(e) => setEditTagInput(e.target.value)}
              onKeyDown={handleEditTagKeyDown}
              placeholder="Add tag and press Enter"
              data-testid="input-edit-tag"
            />
            {editingTags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {editingTags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="gap-1" data-testid={`edit-tag-${index}`}>
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveEditTag(tag)}
                      className="ml-1 hover:text-destructive"
                      data-testid={`button-remove-edit-tag-${index}`}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setTagsDialogOpen(false)}
              data-testid="button-cancel-edit-tags"
            >
              Cancel
            </Button>
            <Button
              onClick={handleEditTagsSubmit}
              data-testid="button-submit-edit-tags"
            >
              Save Tags
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
