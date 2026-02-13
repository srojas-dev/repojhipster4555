import './home.scss';

import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

import { Row, Col, Alert } from 'reactstrap';

import { getLoginUrl, REDIRECT_URL } from 'app/shared/util/url-utils';
import { useAppSelector } from 'app/config/store';

export const Home = () => {
  const account = useAppSelector(state => state.authentication.account);
  useEffect(() => {
    const redirectURL = localStorage.getItem(REDIRECT_URL);
    if (redirectURL) {
      localStorage.removeItem(REDIRECT_URL);
      location.href = `${location.origin}${redirectURL}`;
    }
  });

  return (
    <Row>
      <Col md="3" className="pad">
        <span className="hipster rounded" />
      </Col>
      <Col md="9">
        <h1 className="display-4">Vítejte, Java Hipster!</h1>
        <p className="lead">Toto je vaše domovská stránka</p>
        {
          (account?.login) ? (
            <div>
              <Alert color="success">
                Jste přihlášen jako &quot;{account.login}&quot;.
              </Alert>
            </div>
          ) : (
            <div>
              <Alert color="warning">
                Pokud se chcete 
                <span>&nbsp;</span>
                <a href={getLoginUrl()} className="alert-link">
                  přihlásit
                </a>
                , můžete vyzkoušet predvolené účty:<br/>- Administrátor (jméno=&quot;admin&quot; a heslo=&quot;admin&quot;) <br/>- Uživatel (jméno=&quot;user&quot; a heslo=&quot;user&quot;).
              </Alert>

            </div>
          )
        }
        <p>
          Pokud máte nějaké dotazy týkající se JHipster:
        </p>

        <ul>
          <li>
            <a href="https://www.jhipster.tech/" target="_blank" rel="noopener noreferrer">
              Domovská stránka JHipster
            </a>
          </li>
          <li>
            <a href="https://stackoverflow.com/tags/jhipster/info" target="_blank" rel="noopener noreferrer">
              JHipster ve službě Stack Overflow
            </a>
          </li>
          <li>
            <a href="https://github.com/jhipster/generator-jhipster/issues?state=open" target="_blank" rel="noopener noreferrer">
              Nahlašování chyb JHipster
            </a>
          </li>
          <li>
            <a href="https://gitter.im/jhipster/generator-jhipster" target="_blank" rel="noopener noreferrer">
              Veřejná chatovací místnost JHipster
            </a>
          </li>
          <li>
            <a href="https://twitter.com/jhipster" target="_blank" rel="noopener noreferrer">
              Sledovat @jhipster ve službě Twitter
            </a>
          </li>
        </ul>

        <p>
          Pokud se vám JHipster líbí, nezapomeňte nám dát hvězdičku ve službě
          {' '}
          <a href="https://github.com/jhipster/generator-jhipster" target="_blank" rel="noopener noreferrer">GitHub</a>!
        </p>
      </Col>
    </Row>
  );
};

export default Home;

