describe('TodoMVC - Todo List Application', () => {
  
  beforeEach(() => {
    // Visit the TodoMVC website before each test
    cy.visit('https://todomvc.com/examples/react/')
  })

  // ============ TEST 1: Adding Todos ============
  it('should add a new todo', () => {
    // Find the input field and type a todo
    cy.get('.new-todo').type('Buy groceries')
    
    // Press Enter to add the todo
    cy.get('.new-todo').type('{enter}')
    
    // Verify the todo was added to the list
    cy.get('.todo-list li').should('contain', 'Buy groceries')
  })

  it('should add multiple todos', () => {
    // Add first todo
    cy.get('.new-todo').type('Buy milk{enter}')
    
    // Add second todo
    cy.get('.new-todo').type('Buy eggs{enter}')
    
    // Add third todo
    cy.get('.new-todo').type('Buy bread{enter}')
    
    // Verify all todos are in the list
    cy.get('.todo-list li').should('have.length', 3)
    cy.get('.todo-list').should('contain', 'Buy milk')
    cy.get('.todo-list').should('contain', 'Buy eggs')
    cy.get('.todo-list').should('contain', 'Buy bread')
  })

  // ============ TEST 2: Marking Todos Complete ============
  it('should mark a todo as complete', () => {
    // Add a todo
    cy.get('.new-todo').type('Complete project{enter}')
    
    // Click the checkbox to mark as complete
    cy.get('.todo-list li input[type="checkbox"]').click()
    
    // Verify the todo is marked as complete (has 'completed' class)
    cy.get('.todo-list li').should('have.class', 'completed')
  })

  it('should show completed status on multiple todos', () => {
    // Add todos
    cy.get('.new-todo').type('Task 1{enter}')
    cy.get('.new-todo').type('Task 2{enter}')
    cy.get('.new-todo').type('Task 3{enter}')
    
    // Mark first and third as complete
    cy.get('.todo-list li').eq(0).find('input[type="checkbox"]').click()
    cy.get('.todo-list li').eq(2).find('input[type="checkbox"]').click()
    
    // Verify 2 todos are completed
    cy.get('.todo-list li.completed').should('have.length', 2)
    cy.get('.todo-list li:not(.completed)').should('have.length', 1)
  })

  // ============ TEST 3: Deleting Todos ============
  it('should delete a todo', () => {
    // Add a todo
    cy.get('.new-todo').type('Delete me{enter}')
    
    // Hover over the todo to show delete button
    cy.get('.todo-list li').should('contain', 'Delete me')
    cy.get('.todo-list li').trigger('mouseover')
    
    // Click the delete button
    cy.get('.destroy').click()
    
    // Verify the todo was deleted
    cy.get('.todo-list li').should('not.contain', 'Delete me')
  })

  // ============ TEST 4: Filtering Todos ============
  it('should filter to show only active todos', () => {
    // Add and complete some todos
    cy.get('.new-todo').type('Active task{enter}')
    cy.get('.new-todo').type('Completed task{enter}')
    
    // Mark second todo as complete
    cy.get('.todo-list li').eq(1).find('input[type="checkbox"]').click()
    
    // Click on "Active" filter
    cy.contains('a', 'Active').click()
    
    // Should only show active todos
    cy.get('.todo-list li').should('have.length', 1)
    cy.get('.todo-list li').should('contain', 'Active task')
  })

  it('should filter to show only completed todos', () => {
    // Add and complete todos
    cy.get('.new-todo').type('Active task{enter}')
    cy.get('.new-todo').type('Completed task{enter}')
    
    // Mark second as complete
    cy.get('.todo-list li').eq(1).find('input[type="checkbox"]').click()
    
    // Click on "Completed" filter
    cy.contains('a', 'Completed').click()
    
    // Should only show completed todos
    cy.get('.todo-list li').should('have.length', 1)
    cy.get('.todo-list li').should('contain', 'Completed task')
  })

  it('should show all todos when clicking All filter', () => {
    // Add todos
    cy.get('.new-todo').type('Task 1{enter}')
    cy.get('.new-todo').type('Task 2{enter}')
    cy.get('.new-todo').type('Task 3{enter}')
    
    // Mark some as complete
    cy.get('.todo-list li').eq(0).find('input[type="checkbox"]').click()
    
    // Click "All" filter
    cy.contains('a', 'All').click()
    
    // Should show all todos
    cy.get('.todo-list li').should('have.length', 3)
  })

  // ============ TEST 5: Todo Counter ============
  it('should display correct item count', () => {
    // Add todos
    cy.get('.new-todo').type('Task 1{enter}')
    cy.get('.new-todo').type('Task 2{enter}')
    
    // Check the counter shows 2 items left
    cy.get('.todo-count').should('contain', '2')
    
    // Mark one as complete
    cy.get('.todo-list li').eq(0).find('input[type="checkbox"]').click()
    
    // Counter should now show 1 item left
    cy.get('.todo-count').should('contain', '1')
  })

  // ============ TEST 6: Clear Completed Button ============
  it('should clear all completed todos', () => {
    // Add and complete some todos
    cy.get('.new-todo').type('Keep this{enter}')
    cy.get('.new-todo').type('Delete this{enter}')
    cy.get('.new-todo').type('Delete this too{enter}')
    
    // Mark last two as complete
    cy.get('.todo-list li').eq(1).find('input[type="checkbox"]').click()
    cy.get('.todo-list li').eq(2).find('input[type="checkbox"]').click()
    
    // Click "Clear completed" button
    cy.contains('button', 'Clear completed').click()
    
    // Should only have 1 todo left
    cy.get('.todo-list li').should('have.length', 1)
    cy.get('.todo-list li').should('contain', 'Keep this')
  })

  // ============ TEST 7: Empty State ============
  it('should show empty state when no todos', () => {
    // Initially, there should be no todos
    cy.get('.todo-list li').should('not.exist')
    
    // The input should be visible and ready
    cy.get('.new-todo').should('be.visible')
  })

  // ============ TEST 8: Complete User Journey ============
  it('should complete a full user workflow', () => {
    // User adds multiple todos
    cy.get('.new-todo').type('Buy groceries{enter}')
    cy.get('.new-todo').type('Cook dinner{enter}')
    cy.get('.new-todo').type('Wash dishes{enter}')
    
    // User completes first todo
    cy.get('.todo-list li').eq(0).find('input[type="checkbox"]').click()
    
    // User filters to see only active todos
    cy.contains('a', 'Active').click()
    cy.get('.todo-list li').should('have.length', 2)
    
    // User completes another todo
    cy.get('.todo-list li').eq(0).find('input[type="checkbox"]').click()
    
    // User clicks All to see everything
    cy.contains('a', 'All').click()
    cy.get('.todo-list li').should('have.length', 3)
    
    // User clears completed items
    cy.contains('button', 'Clear completed').click()
    
    // Only 1 active todo remains
    cy.get('.todo-list li').should('have.length', 1)
    cy.get('.todo-count').should('contain', '1')
  })
})