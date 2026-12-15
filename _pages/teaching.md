---
layout: page
title: Ensino
permalink: /teaching/
description: Informações sobre o planejamento de disciplinas ministradas e outros materiais educacionais produzidos.
nav: true
nav_order: 6
display_categories: [disciplinas, materiais]
horizontal: false
---

Gosto de começar a aula com um problema de engenharia. A turma propõe uma solução, testa o que construiu e explica os resultados. As metodologias de aprendizagem ativa fazem parte desse trabalho.

## Na sala de aula

<div class="teaching-topics">
  <details><summary>Aprendizado de máquina</summary><p>Comparamos classificadores, investigamos os erros com matrizes de confusão e testamos como a escolha dos dados altera os resultados.</p></details>
  <details><summary>Processamento digital de imagens</summary><p>A turma escolhe entre guiar um robô com uma ESP32-CAM e reproduzir o método de um artigo científico. Em ambos os projetos, os alunos precisam demonstrar onde o algoritmo funciona e onde falha.</p></details>
  <details><summary>Fundamentos de programação</summary><p>O desafio é fazer um robô simulado parar a uma distância definida de um obstáculo. Os grupos programam o controle, medem o erro de parada e documentam os testes no Gazebo.</p></details>
  <details><summary>Sistemas digitais</summary><p>Partimos de uma tabela-verdade para construir um circuito. Depois, introduzimos memória e usamos máquinas de estados para descrever sistemas que dependem da sequência das entradas.</p></details>
</div>

## Disciplinas e materiais

<div class="projects">
{%- if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {%- for category in page.display_categories %}
  <h2 class="category">{{ category }}</h2>
  {%- assign categorized_projects = site.projects | where: "category", category -%}
  {%- assign sorted_projects = categorized_projects | sort: "importance" %}
  <!-- Generate cards for each project -->
  {% if page.horizontal -%}
  <div class="container">
    <div class="row row-cols-2">
    {%- for project in sorted_projects -%}
      {% include projects_horizontal.html %}
    {%- endfor %}
    </div>
  </div>
  {%- else -%}
  <div class="grid">
    {%- for project in sorted_projects -%}
      {% include projects.html %}
    {%- endfor %}
  </div>
  {%- endif -%}
  {% endfor %}

{%- else -%}
<!-- Display projects without categories -->
  {%- assign sorted_projects = site.projects | sort: "importance" -%}
  <!-- Generate cards for each project -->
  {% if page.horizontal -%}
  <div class="container">
    <div class="row row-cols-2">
    {%- for project in sorted_projects -%}
      {% include projects_horizontal.html %}
    {%- endfor %}
    </div>
  </div>
  {%- else -%}
  <div class="grid">
    {%- for project in sorted_projects -%}
      {% include projects.html %}
    {%- endfor %}
  </div>
  {%- endif -%}
{%- endif -%}
</div>
