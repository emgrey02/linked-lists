# Project: Linked Lists

from [The Odin Project](https://theodinproject.com)

# Description

Create a linked list with javascript to learn more about this fundamental data
structure. Linked Lists are dynamic, meaning they can expand and shrink even
within it's given space. Some languages like C or Java need the size of an array
when creating it. If you try to access an index outside of the array's given
space, an error occurs. In their case, linked lists can be helpful in order to
be able to dynamically allocate data. Rather, in javascript, arrays aren't
limited to a certain size, so linked lists may not be necessary; it depends!

A linked list is a linear collection of data elements called nodes that "point"
to the next node by means of a pointer. This is how each element is "linked".

Here's a representation of a linked list:

```
[ NODE(head) ] -> [ NODE ] -> [ NODE(tail) ] -> null
```

In this project I created a LinkedList class which has various methods that can
add, insert, find, or remove data from the LinkedList.
